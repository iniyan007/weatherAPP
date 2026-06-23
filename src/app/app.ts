import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { WeatherService, WeatherForecast } from './weather.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('Weather Forecast');
  weatherData = signal<WeatherForecast[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.fetchWeatherData();
  }

  fetchWeatherData() {
    this.loading.set(true);
    this.error.set(null);
    this.weatherService.getWeatherForecast().subscribe({
      next: (data) => {
        this.weatherData.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching weather data:', err);
        this.error.set('Failed to fetch weather data. Make sure the backend is running on localhost:5000');
        this.loading.set(false);
      },
    });
  }
}

