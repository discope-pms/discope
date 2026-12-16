import { Location } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ContextService } from 'sb-shared-lib';

@Component({
    selector: 'app',
    templateUrl: 'app.component.html',
    styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit  {

    public ready: boolean = false;

    private descriptor: any = {
        context: {
            "entity": "sale\\pos\\CashdeskSession",
            "view": "dashboard.default"
        }
    };

    private viewInitialized: boolean = false;
    private removeContextFromUrl: boolean = false;

    constructor(
        private context: ContextService,
        private location: Location,
        private route: ActivatedRoute,
        private router: Router
    ) {}

    public ngOnInit() {
        console.log('AppComponent::ngOnInit');
        this.context.ready.subscribe((ready: boolean) => {
            this.ready = ready;
        });

        this.route.queryParams.subscribe((queryParams: Params) => {
            if(queryParams?.context) {
                try {
                    const descriptor = JSON.parse(queryParams.context);
                    this.descriptor = descriptor.context ? descriptor : { context: descriptor };
                    this.removeContextFromUrl = true;

                    if(this.viewInitialized) {
                        this.loadDescriptor();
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

        this.context.setTarget('#sb-container-pos');
        this.viewInitialized = true;
        this.loadDescriptor();
    }

    private loadDescriptor(): void {
        this.context.change(this.descriptor);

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
