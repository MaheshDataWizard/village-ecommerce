import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { Products } from "./shared/products/products";
import { Bestsellers } from "./shared/bestsellers/bestsellers";
@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Products, Bestsellers],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('village-ecommerce');
}
