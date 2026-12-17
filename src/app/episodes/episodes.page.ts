import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import { Episode } from '../core/models/rick-and-morty.models';
import { RickAndMortyService } from '../core/services/rick-and-morty.service';

@Component({
  selector: 'app-episodes',
  templateUrl: 'episodes.page.html',
  styleUrls: ['episodes.page.scss'],
  standalone: false,
})
export class EpisodesPage implements OnInit {
  episodes: Episode[] = [];
  name = '';
  code = '';
  page = 1;
  hasNextPage = true;
  loading = false;
  errorMessage = '';

  constructor(private api: RickAndMortyService) {}

  ngOnInit(): void {
    this.load(true);
  }

  load(reset = false): void {
    if (reset) {
      this.episodes = [];
      this.page = 1;
      this.hasNextPage = true;
    }
    if (this.loading) return;
    this.loading = true;
    this.errorMessage = '';
    this.api.getEpisodes(this.page, { name: this.name, episode: this.code }).subscribe({
      next: response => {
        this.episodes = [...this.episodes, ...response.results];
        this.hasNextPage = response.info.next !== null;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        if (error.status === 404) {
          this.hasNextPage = false;
        } else {
          this.errorMessage = 'Não foi possível consultar os episódios. Verifique sua conexão e tente novamente.';
        }
      },
    });
  }

  applyFilters(): void {
    this.load(true);
  }

  loadMore(event: InfiniteScrollCustomEvent): void {
    if (!this.hasNextPage) {
      event.target.complete();
      return;
    }
    this.page++;
    this.api.getEpisodes(this.page, { name: this.name, episode: this.code }).subscribe({
      next: response => {
        this.episodes = [...this.episodes, ...response.results];
        this.hasNextPage = response.info.next !== null;
        event.target.complete();
      },
      error: (error: HttpErrorResponse) => {
        if (error.status !== 404) {
          this.errorMessage = 'Não foi possível carregar mais episódios.';
        }
        event.target.complete();
      },
    });
  }

  episodeNumber(code: string): string {
    const match = /^S(\d+)E(\d+)$/i.exec(code);
    return match ? `Temporada ${Number(match[1])} • Episódio ${Number(match[2])}` : code;
  }
}
