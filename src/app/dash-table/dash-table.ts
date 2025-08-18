import {
  Component,
  ViewChild,
  AfterViewInit,
  OnInit,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AddProductDialog } from '../add-product-dialog/add-product-dialog';
import { MatDialog } from '@angular/material/dialog';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

@Component({
  selector: 'app-dash-table',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule, 
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
  ],
  templateUrl: './dash-table.html',
  styleUrls: ['./dash-table.css'],
})
export class DashTable implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['name', 'category', 'price', 'actions'];
  dataSource = new MatTableDataSource<Product>();

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.fetchProducts();

    this.dataSource.filterPredicate = (data: Product, filter: string) => {
      const search = filter.trim().toLowerCase();
      return (
        data.name.toLowerCase().includes(search) ||
        data.category.toLowerCase().includes(search) ||
        data.price.toString().includes(search)
      );
    };
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
      this.cdr.detectChanges();
    });
  }

  fetchProducts() {
    this.http
      .get<Product[]>('http://localhost:3000/products')
      .subscribe((data) => {
        this.dataSource.data = data;
      });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  editItem(row: Product) {
    console.log('Edit:', row);
  }

  deleteItem(row: Product) {
    console.log('Delete:', row);
  }

  OpenPopUp() {
    this.dialog.open(AddProductDialog, {
      width: '60%',
      height: '400px',
    });
  }
  
}
