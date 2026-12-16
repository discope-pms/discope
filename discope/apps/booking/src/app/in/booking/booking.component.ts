import { AfterViewInit, Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ContextService } from 'sb-shared-lib';


@Component({
  selector: 'booking',
  templateUrl: 'booking.component.html',
  styleUrls: ['booking.component.scss']
})
export class BookingComponent implements OnInit, AfterViewInit, OnDestroy {

    // rx subject for unsubscribing subscriptions on destroy
    private ngUnsubscribe = new Subject<void>();

    public ready: boolean = false;

    private descriptor: any = {
        context: {
            entity: 'sale\\booking\\Booking',
            view:   'form.default'
        }
    };

    private booking_id: number = 0;
    private viewInitialized: boolean = false;

    constructor(
        private route: ActivatedRoute,
        private context: ContextService
    ) {}

    public ngAfterViewInit() {
        console.debug('BookingComponent::ngAfterViewInit');

        this.context.setTarget('#sb-container-booking');
        this.viewInitialized = true;
        this.descriptor.context.domain = ["id", "=", this.booking_id];
        this.loadDescriptor();
    }

    public ngOnInit() {
        console.debug('BookingComponent::ngOnInit');

        this.context.ready.pipe(takeUntil(this.ngUnsubscribe)).subscribe( (ready:boolean) => {
            this.ready = ready;
        });

        this.route.queryParams.pipe(takeUntil(this.ngUnsubscribe)).subscribe( (queryParams: Params) => {
            if(queryParams?.context) {
                try {
                    const descriptor = JSON.parse(queryParams.context);
                    this.descriptor = descriptor.context ? descriptor : { context: descriptor };

                    if(this.viewInitialized) {
                        this.descriptor.context.domain = ["id", "=", this.booking_id];
                        this.loadDescriptor();
                    }
                }
                catch(error) {
                    console.warn('Invalid context query parameter.');
                }
            }
        });

        /*
            routing module is AppRoutingModule, siblings are /planning and /bookings
        */
        this.route.params.pipe(takeUntil(this.ngUnsubscribe)).subscribe( async (params) => {
            this.booking_id = <number> parseInt(params['booking_id'], 10);
            if(this.ready && this.viewInitialized) {
                this.descriptor.context.domain = ["id", "=", this.booking_id];
                this.descriptor.context.reset = true;
                this.loadDescriptor();
            }
        });
    }

    private loadDescriptor(): void {
        this.context.change(this.descriptor);
    }

    public ngOnDestroy() {
        console.debug('BookingComponent::ngOnDestroy');
        this.ngUnsubscribe.next();
        this.ngUnsubscribe.complete();
    }
}
