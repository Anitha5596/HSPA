
import { Component } from '@angular/core';

@Component({
  selector: 'app-property-card',
  standalone: true,
  templateUrl: './property-card.component.html',
  styleUrls: ['./property-card.component.css'],
})
export class PropertyCardComponent {
  Property: any = {
    "Id":1,
    "Name": "Anitha House",
    "Type": "House",
    "Price": "$1000",
  }
}

 