import { Component, OnDestroy, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import { EMPTY, Subject, Subscription, catchError, debounceTime, switchMap } from 'rxjs';
import { Episode } from '../core/models/rick-and-morty.models';
import { RickAndMortyService } from '../core/services/rick-and-morty.service';

@Component({
  selector: 'app-episodes',
  templateUrl: 'episodes.page.html',
  styleUrls: ['episodes.page.scss'],
  standalone: false,
})
export class EpisodesPage implements OnInit, OnDestroy {
  episodes: Episode[] = [];
  name = '';
  code = '';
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
        this.loading = true;
        this.errorMessage = '';
        this.noResults = false;
        return this.api.getEpisodes(requestedPage, { name: this.name.trim(), episode: this.code.trim() }).pipe(
          catchError((error: HttpErrorResponse) => {
            this.loading = false;
            if (error.status === 404) {
              this.episodes = [];
              this.noResults = true;
              this.hasNextPage = false;
              this.totalPages = 1;
            } else {
              this.errorMessage = 'Não foi possível consultar os episódios. Verifique sua conexão e tente novamente.';
            }
            return EMPTY;
          })
        );
      })
    ).subscribe(response => {
      this.page = 1;
      this.totalPages = response.info.pages;
      this.episodes = response.results;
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
    this.episodes = [];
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

  onCodeInput(event: CustomEvent): void {
    this.code = (event.detail?.value as string) ?? '';
    this.applyFilters();
  }

  loadMore(event: InfiniteScrollCustomEvent): void {
    if (!this.hasNextPage || this.page >= this.totalPages || this.loading || this.loadingMore) {
      event.target.complete();
      return;
    }
    const requestedPage = this.page + 1;
    this.loadingMore = true;
    this.loadMoreSubscription = this.api.getEpisodes(requestedPage, { name: this.name.trim(), episode: this.code.trim() }).pipe(
      catchError((error: HttpErrorResponse) => {
        this.loadingMore = false;
        if (error.status === 404) {
          this.hasNextPage = false;
        } else {
          this.errorMessage = 'Não foi possível carregar mais episódios.';
        }
        event.target.complete();
        return EMPTY;
      })
    ).subscribe({
      next: response => {
        this.episodes = [...this.episodes, ...response.results];
        this.page = requestedPage;
        this.totalPages = response.info.pages;
        this.hasNextPage = response.info.next !== null;
        this.loadingMore = false;
        event.target.complete();
      },
    });
  }

  episodeNumber(code: string): string {
    const match = /^S(\d+)E(\d+)$/i.exec(code);
    return match ? `Temporada ${Number(match[1])} • Episódio ${Number(match[2])}` : code;
  }
}
