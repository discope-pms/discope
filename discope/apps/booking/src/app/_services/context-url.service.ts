import { Location } from '@angular/common';
import { Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ContextUrlService {

    private started: boolean = false;

    constructor(
        private router: Router,
        private location: Location
    ) {}

    public start(): void {
        if(this.started) {
            return;
        }

        this.started = true;
        this.removeContextFromUrl();

        this.router.events.pipe(
            filter((event): event is NavigationEnd => event instanceof NavigationEnd)
        ).subscribe(() => this.removeContextFromUrl());
    }

    private removeContextFromUrl(): void {
        const urlTree = this.router.parseUrl(this.router.url);
        if(!Object.prototype.hasOwnProperty.call(urlTree.queryParams, 'context')) {
            return;
        }

        delete urlTree.queryParams.context;
        this.location.replaceState(this.router.serializeUrl(urlTree));
    }
}
