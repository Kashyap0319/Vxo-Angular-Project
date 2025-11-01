import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private API = 'https://jsonplaceholder.typicode.com/todos';

  constructor(private http: HttpClient) { }

  /**
   * Fetch todos from JSONPlaceholder with pagination and optional completed filter
   * @param start - start index for pagination (used as _start)
   * @param limit - number of items to fetch (used as _limit)
   * @param completed - optional filter for completed=true/false
   */
  getTodos(start: number, limit: number, completed?: boolean): Observable<Todo[]> {
    // note: no space before ?
    let url = `${this.API}?_start=${start}&_limit=${limit}`;
    if (completed !== undefined) {
      url += `&completed=${completed}`;
    }
    return this.http.get<Todo[]>(url);
  }
}

