import { Location } from '@angular/common';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { ContextService } from 'sb-shared-lib';


@Component({
  selector: 'app',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit  {
    // rx subject for unsubscribing subscriptions on destroy
    private ngUnsubscribe = new Subject<void>();

    public ready: boolean = false;

    // flag telling if the route to which the component is associated with is currently active (amongst routes defined in first parent routing module)
    private active = false;

    private default_descriptor: any = {
        // route is current ng route
        context: {
            "entity": "sale\\pay\\Payment",
            "view": "dashboard.default"
        }
    };

    private queryDescriptor: any = null;
    private viewInitialized: boolean = false;
    private removeContextFromUrl: boolean = false;

    constructor(
        private context: ContextService,
        private location: Location,
        private route: ActivatedRoute,
        private router: Router
    ) {}

    public ngOnDestroy() {
        console.log('AppComponent::ngOnDestroy');
        this.ngUnsubscribe.next();
        this.ngUnsubscribe.complete();
    }

    public ngOnInit() {
        console.log('AppComponent::ngOnInit');
        this.context.ready.subscribe( (ready:boolean) => {
            this.ready = ready;
        });

        this.route.queryParams.subscribe((queryParams: Params) => {
            if(queryParams?.context) {
                try {
                    const descriptor = JSON.parse(queryParams.context);
                    this.queryDescriptor = descriptor.context ? descriptor : { context: descriptor };
                    this.removeContextFromUrl = true;

                    if(this.viewInitialized) {
                        this.loadDescriptor(this.queryDescriptor);
                    }
                }
                catch(error) {
                    console.warn('Invalid context query parameter.');
                }
            }
        });
    }

    public ngAfterViewInit() {
        console.log('AppComponent::ngAfterViewInit');

        this.context.setTarget('#sb-container-sale');
        this.viewInitialized = true;

        if(this.queryDescriptor) {
            this.loadDescriptor(this.queryDescriptor);
        }
        else {
            const descriptor = this.context.getDescriptor();
            if(!Object.keys(descriptor.context).length) {
                console.log('AppComponent : requesting change', this.default_descriptor);
                this.context.change(this.default_descriptor);
            }
        }

        this.active = true;
    }

    private loadDescriptor(descriptor: any): void {
        this.context.change(descriptor);

        if(this.removeContextFromUrl) {
            const urlTree = this.router.createUrlTree([], {
                relativeTo: this.route,
                queryParams: { context: null },
                queryParamsHandling: 'merge'
            });

            this.location.replaceState(this.router.serializeUrl(urlTree));
            this.removeContextFromUrl = false;
        }
    }
}
