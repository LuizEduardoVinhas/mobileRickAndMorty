import { Component, OnDestroy, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import { EMPTY, Subject, Subscription, catchError, debounceTime, switchMap } from 'rxjs';
import { Character } from '../core/models/rick-and-morty.models';
import { RickAndMortyService } from '../core/services/rick-and-morty.service';

@Component({
  selector: 'app-characters',
  templateUrl: 'characters.page.html',
  styleUrls: ['characters.page.scss'],
  standalone: false,
})
export class CharactersPage implements OnInit, OnDestroy {
  characters: Character[] = [];
  name = '';
  status = '';
  species = '';
  gender = '';
  page = 1;
  totalPages = 1;
  hasNextPage = true;
  loading = false;
  loadingMore = false;
  noResults = false;
  errorMessage = '';
  private readonly filters$ = new Subject<void>();
  private filterSubscription?: Subscription;
  private loadMoreSubscription?: Subscription;

  constructor(private api: RickAndMortyService) {}

  ngOnInit(): void {
    this.filterSubscription = this.filters$.pipe(
      debounceTime(350),
      switchMap(() => {
        const requestedPage = 1;
        const filters = {
          name: this.name.trim(),
          status: this.status,
          species: this.species.trim(),
          gender: this.gender,
        };
        this.loading = true;
        this.errorMessage = '';
        this.noResults = false;
        return this.api.getCharacters(requestedPage, filters).pipe(
          catchError((error: HttpErrorResponse) => {
            this.loading = false;
            if (error.status === 404) {
              this.characters = [];
              this.noResults = true;
              this.hasNextPage = false;
              this.totalPages = 1;
            } else {
              this.errorMessage = 'Não foi possível consultar os personagens. Verifique sua conexão e tente novamente.';
            }
            return EMPTY;
          })
        );
      })
    ).subscribe(response => {
      this.page = 1;
      this.totalPages = response.info.pages;
      this.characters = response.results;
      this.hasNextPage = response.info.next !== null;
      this.noResults = response.results.length === 0;
      this.loading = false;
    });
    this.applyFilters();
  }

  ngOnDestroy(): void {
    this.filterSubscription?.unsubscribe();
    this.loadMoreSubscription?.unsubscribe();
  }

  applyFilters(): void {
    this.loadMoreSubscription?.unsubscribe();
    this.loadingMore = false;
    this.characters = [];
    this.page = 1;
    this.hasNextPage = true;
    this.errorMessage = '';
    this.noResults = false;
    this.loading = true;
    this.filters$.next();
  }

  onNameInput(event: CustomEvent): void {
    this.name = (event.detail?.value as string) ?? '';
    this.applyFilters();
  }

  onSpeciesInput(event: CustomEvent): void {
    this.species = (event.detail?.value as string) ?? '';
    this.applyFilters();
  }

  loadMore(event: InfiniteScrollCustomEvent): void {
    if (!this.hasNextPage || this.page >= this.totalPages || this.loading || this.loadingMore) {
      event.target.complete();
      return;
    }
    const requestedPage = this.page + 1;
    this.loadingMore = true;
    this.loadMoreSubscription = this.api.getCharacters(requestedPage, {
      name: this.name.trim(),
      status: this.status,
      species: this.species.trim(),
      gender: this.gender,
    }).pipe(
      catchError((error: HttpErrorResponse) => {
        this.loadingMore = false;
        if (error.status === 404) {
          this.hasNextPage = false;
        } else {
          this.errorMessage = 'Não foi possível carregar mais personagens.';
        }
        event.target.complete();
        return EMPTY;
      })
    ).subscribe({
      next: response => {
        this.characters = [...this.characters, ...response.results];
        this.page = requestedPage;
        this.totalPages = response.info.pages;
        this.hasNextPage = response.info.next !== null;
        this.loadingMore = false;
        event.target.complete();
      },
    });
  }
}
