import { NgModule } from '@angular/core';
import { TranslatePipe } from './translate.pipe';

const sharedPipes = [
    TranslatePipe
];

@NgModule({
    imports: [],
    declarations: [
        ...sharedPipes
    ],
    providers: [],
    exports: [
        ...sharedPipes
    ]
})
export class AppSharedPipesModule { }
