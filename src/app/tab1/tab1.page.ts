import { Component, OnInit } from '@angular/core';
import { PotterService, Book } from '../services/potter'; // Importa os dois do mesmo arquivo

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone:false
})
export class Tab1Page implements OnInit {
  books: Book[] = []; // Agora o erro sumirá aqui também

  constructor(private potterService: PotterService) {}

  ngOnInit() {
    this.potterService.getBooks().subscribe(data => {
      this.books = data;
    });
  }
}