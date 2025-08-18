import { Component } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { AddProductDialog } from '../add-product-dialog/add-product-dialog';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class HeaderComponent {
  constructor(private dialog: MatDialog) {}

  openAddProductDialog() {
    console.log('Opening Add Product Dialog...');
    this.dialog.open(AddProductDialog, {
      width: '400px',
    });
  }
}
