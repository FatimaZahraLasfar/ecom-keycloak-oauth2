import Keycloak, { KeycloakProfile } from 'keycloak-js';
import { Component, OnInit, ChangeDetectorRef, signal } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {

  protected readonly title = signal('ecom-app-angular');

  isAuthenticated = false;
  profile?: KeycloakProfile;

  constructor(
    public readonly keycloak: Keycloak,
    private cdr: ChangeDetectorRef
  ) {}


  async ngOnInit(): Promise<void> {
    this.keycloak.onAuthSuccess = async () => {
      await this.updateUser();
    };

    this.keycloak.onAuthRefreshSuccess = async () => {
      await this.updateUser();
    };

    this.keycloak.onAuthLogout = () => {
      this.isAuthenticated = false;
      this.profile = undefined;
      this.cdr.detectChanges();
    };

    await this.updateUser();
  }

  async updateUser(): Promise<void> {
    this.isAuthenticated = !!this.keycloak.authenticated;

    if (this.isAuthenticated) {
      try {
        this.profile = await this.keycloak.loadUserProfile();
      } catch (error) {
        console.error('Profile loading failed:', error);
      }
    } else {
      this.profile = undefined;
    }

    this.cdr.detectChanges();
  }

  protected async handleLogin(): Promise<void> {
    await this.keycloak.login({
      redirectUri: window.location.origin
    });
  }

  protected async handleLogout(): Promise<void> {
    await this.keycloak.logout({
      redirectUri: window.location.origin
    });
  }
}
