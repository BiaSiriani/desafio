import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicModule } from '@ionic/angular';
import { NgChartsModule } from 'ng2-charts';
import { AppComponent } from '../app.component';
@NgModule({
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    NgChartsModule
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}

