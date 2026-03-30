import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 1. Defina a interface AQUI dentro do serviço primeiro
export interface Book {
  number: number;
  title: string;
  originalTitle: string;
  releaseDate: string;
  description: string;
  pages: number;
  cover: string;
}

@Injectable({
  providedIn: 'root'
})
export class PotterService {
  // URL da API (estamos usando a versão em português 'pt')
  private apiUrl = 'https://potterapi-fedeperin.vercel.app/pt/books';

  constructor(private http: HttpClient) { }

  // 2. Agora o TS sabe o que é 'Book' e não dará erro no Observable
  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }
}