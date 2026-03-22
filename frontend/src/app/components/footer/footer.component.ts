import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer mt-auto py-5 bg-dark text-light">
      <div class="container">
        <div class="row">
          <div class="col-md-4">
            <h5 class="logo mb-3">ELECTRO</h5>
            <p>Your one-stop shop for premium electronics and gadgets. Quality guaranteed.</p>
          </div>
          <div class="col-md-4 text-center">
            <h5>Quick Links</h5>
            <ul class="list-unstyled">
              <li><a href="#" class="text-light text-decoration-none">Privacy Policy</a></li>
              <li><a href="#" class="text-light text-decoration-none">Terms of Service</a></li>
              <li><a href="#" class="text-light text-decoration-none">Contact Us</a></li>
            </ul>
          </div>
          <div class="col-md-4 text-end">
            <h5>Follow Us</h5>
            <div class="social-icons">
              <a href="#" class="text-light me-3"><i class="fa fa-facebook"></i></a>
              <a href="#" class="text-light me-3"><i class="fa fa-twitter"></i></a>
              <a href="#" class="text-light"><i class="fa fa-instagram"></i></a>
            </div>
          </div>
        </div>
        <hr class="my-4 bg-secondary">
        <div class="text-center">
          <span class="text-muted">© 2026 ELECTRO. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      border-top: 1px solid #444;
    }
    .logo {
      font-weight: 800;
      color: #ffef3c;
    }
    .social-icons i {
      font-size: 1.5rem;
      transition: transform 0.3s;
    }
    .social-icons i:hover {
      transform: scale(1.2);
      color: #ffef3c;
    }
  `]
})
export class FooterComponent {}
