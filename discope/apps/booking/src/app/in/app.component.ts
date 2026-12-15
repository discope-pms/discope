import { AfterViewInit, Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ContextService } from 'sb-shared-lib';

@Component({
    selector: 'app',
    templateUrl: 'app.component.html',
    styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {

    // rx subject for unsubscribing subscriptions on destroy
    private ngUnsubscribe = new Subject<void>();

    public ready: boolean = false;

    private descriptor: any = {
        context: {
            "entity": "discope\\core\\alert\\Message",
            "view": "list.default"
        }
    };

    private viewInitialized: boolean = false;

    constructor(
        private context: ContextService,
        private route: ActivatedRoute
    ) {}

    public ngOnInit() {
        this.context.ready.pipe(takeUntil(this.ngUnsubscribe)).subscribe( (ready:boolean) => {
            this.ready = ready;
        });

        this.route.queryParams.pipe(takeUntil(this.ngUnsubscribe)).subscribe( (queryParams: Params) => {
            if(queryParams?.context) {
                try {
                    const descriptor = JSON.parse(queryParams.context);
                    this.descriptor = descriptor.context ? descriptor : { context: descriptor };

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

        this.context.setTarget('#sb-container-booking');
        this.viewInitialized = true;
        this.loadDescriptor();
    }

    private loadDescriptor(): void {
        this.context.change(this.descriptor);
    }

    public ngOnDestroy() {
        console.debug('AppComponent::ngOnDestroy');
        this.ngUnsubscribe.next();
        this.ngUnsubscribe.complete();
    }
}
