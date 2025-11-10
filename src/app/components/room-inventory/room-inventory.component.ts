import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-room-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './room-inventory.component.html',
  styleUrls: ['./room-inventory.component.css']
})
export class RoomInventoryComponent {
  dateRange = '28/06/2025 - 04/07/2025';
  days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  selectedDays: number[] = [];
  showNettRate = false;
  submitText = 'Submit Inventory';
  formValid = false;

  rooms = [
    { label: 'Twin Bed Room', value: 10 },
    { label: 'Beach Room', value: 10 },
    { label: 'Executive Room', value: 5 }
  ];

  toggleDay(index: number): void {
    const pos = this.selectedDays.indexOf(index);
    pos >= 0 ? this.selectedDays.splice(pos, 1) : this.selectedDays.push(index);
    this.validateForm();
  }

  validateForm(): void {
    const hasSelectedDays = this.selectedDays.length > 0;
    const hasRoomData = this.rooms.some(r => r.value > 0);
    this.formValid = hasSelectedDays && hasRoomData;
  }

  openCalendar(): void {
    console.log('Calendar open event – integrate Angular Material date picker later');
  }

  submitInventory(): void {
    const inventoryData = {
      dateRange: this.dateRange,
      selectedDays: this.selectedDays,
      showNettRate: this.showNettRate,
      rooms: this.rooms
    };

    console.log('Submitting:', inventoryData);
    this.submitText = 'Submitted!';
    setTimeout(() => (this.submitText = 'Submit Inventory'), 2000);
  }
}
