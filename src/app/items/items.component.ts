import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo.model';

@Component({
    selector: 'app-items',
    templateUrl: './items.component.html',
    styleUrls: ['./items.component.css']
})
export class ItemsComponent implements OnInit, AfterViewInit {
    todos: Todo[] = [];
    filter: string = 'all';
    start: number = 0;
    limit: number = 10;
    hasMore: boolean = true;
    loading: boolean = false;
    error: boolean = false;
    skeletons = Array(10);

    @ViewChild('bottom', { static: false }) bottom!: ElementRef<HTMLDivElement>;
    private observer!: IntersectionObserver;

    constructor(private todoService: TodoService) {}

    ngOnInit(): void {
        this.loadTodos(true);
    }

    ngAfterViewInit(): void {
        this.observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !this.loading && this.hasMore) {
                this.loadTodos();
            }
        });
        if (this.bottom) {
            this.observer.observe(this.bottom.nativeElement);
        }
    }

    setFilter(filter: string): void {
        if (this.filter === filter) return;
        this.filter = filter;
        this.start = 0;
        this.todos = [];
        this.hasMore = true;
        this.error = false;
        this.loadTodos(true);
    }

    loadTodos(reset: boolean = false): void {
        if (this.loading || !this.hasMore) return;
        this.loading = true;
        this.error = false;
        const completed = this.filter === 'true' ? true : this.filter === 'false' ? false : undefined;
        this.todoService.getTodos(this.start, this.limit, completed).subscribe({
            next: (data) => {
                this.todos = reset ? data : [...this.todos, ...data];
                this.start += this.limit;
                if (data.length < this.limit) {
                    this.hasMore = false;
                }
                this.loading = false;
            },
            error: () => {
                this.error = true;
                this.loading = false;
            }
        });
    }
}