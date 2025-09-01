import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ZardButtonComponent } from '@shared/components/button/button.component';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [ZardButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-background text-foreground p-8">
      <div class="max-w-4xl mx-auto space-y-12">
        <!-- Header -->
        <header class="text-center space-y-4">
          <h1 class="text-display-2 text-primary">Custom Design System Demo</h1>
          <p class="text-body-1 text-muted-foreground">
            Showcasing the custom design tokens integrated into ZardUI
          </p>
        </header>

        <!-- Typography Section -->
        <section class="space-y-6">
          <h2 class="text-heading-2 text-primary">Typography Scale</h2>
          <div class="space-y-4">
            <div>
              <h3 class="text-display-1">Display 1 - Source Sans Pro Light</h3>
              <p class="text-caption text-muted-foreground">96px, 300 weight, 130% line-height</p>
            </div>
            <div>
              <h3 class="text-heading-1">Heading 1 - Source Sans Pro Regular</h3>
              <p class="text-caption text-muted-foreground">48px, 400 weight, 130% line-height</p>
            </div>
            <div>
              <h4 class="text-heading-3">Heading 3 - Source Sans Pro Regular</h4>
              <p class="text-caption text-muted-foreground">24px, 400 weight, 130% line-height</p>
            </div>
            <div>
              <p class="text-body-1">Body 1 - Regular body text with 150% line height for optimal readability.</p>
              <p class="text-body-2">Body 2 - Smaller body text, also with 150% line height.</p>
            </div>
            <div>
              <p class="text-label-1">Label 1 - Bold</p>
              <p class="text-label-2">Label 2 - Semibold</p>
              <p class="text-caption">Caption text - For smaller annotations</p>
              <p class="text-overline">Overline text - All caps with letter spacing</p>
            </div>
          </div>
        </section>

        <!-- Color Palette Section -->
        <section class="space-y-6">
          <h2 class="text-heading-2 text-primary">Color Palette</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <!-- Primary Colors -->
            <div class="space-y-2">
              <h3 class="text-label-2">Primary (Space Cadet)</h3>
              <div class="h-16 bg-space-cadet-500 rounded-lg"></div>
              <div class="h-8 bg-space-cadet-600 rounded"></div>
              <div class="h-8 bg-space-cadet-400 rounded"></div>
              <div class="h-8 bg-space-cadet-0 rounded"></div>
            </div>
            
            <!-- Secondary Colors -->
            <div class="space-y-2">
              <h3 class="text-label-2">Secondary (Vista Blue)</h3>
              <div class="h-16 bg-vista-blue-500 rounded-lg"></div>
              <div class="h-8 bg-vista-blue-600 rounded"></div>
              <div class="h-8 bg-vista-blue-50 rounded"></div>
              <div class="h-8 bg-vista-blue-0 rounded"></div>
            </div>

            <!-- Accent Colors -->
            <div class="space-y-2">
              <h3 class="text-label-2">Highlight (Tiffany Blue)</h3>
              <div class="h-16 bg-highlight rounded-lg"></div>
              <div class="text-caption">Accent color for highlights</div>
            </div>

            <!-- Status Colors -->
            <div class="space-y-2">
              <h3 class="text-label-2">Status Colors</h3>
              <div class="h-8 bg-success rounded text-success-foreground flex items-center justify-center text-xs">Success</div>
              <div class="h-8 bg-warning rounded text-warning-foreground flex items-center justify-center text-xs">Warning</div>
              <div class="h-8 bg-destructive rounded text-destructive-foreground flex items-center justify-center text-xs">Error</div>
              <div class="h-8 bg-info rounded text-info-foreground flex items-center justify-center text-xs">Info</div>
            </div>
          </div>
        </section>

        <!-- Button Variants Section -->
        <section class="space-y-6">
          <h2 class="text-heading-2 text-primary">Button Components</h2>
          <div class="flex flex-wrap gap-4">
            <z-button>Primary Button</z-button>
            <z-button zType="destructive">Destructive Button</z-button>
            <z-button zType="outline">Outline Button</z-button>
            <z-button zType="secondary">Secondary Button</z-button>
            <z-button zType="ghost">Ghost Button</z-button>
            <z-button zType="link">Link Button</z-button>
          </div>
          
          <div class="flex flex-wrap gap-4 items-center">
            <z-button zSize="sm">Small</z-button>
            <z-button zSize="default">Default</z-button>
            <z-button zSize="lg">Large</z-button>
            <z-button zSize="icon">🎨</z-button>
          </div>

          <div class="flex flex-wrap gap-4">
            <z-button zShape="default">Default</z-button>
            <z-button zShape="circle">Circle</z-button>
            <z-button zShape="square">Square</z-button>
          </div>

          <div class="space-y-2">
            <z-button [zFull]="true">Full Width Button</z-button>
            <z-button [zLoading]="true">Loading Button</z-button>
          </div>
        </section>

        <!-- Cards Section -->
        <section class="space-y-6">
          <h2 class="text-heading-2 text-primary">Card Components</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="bg-card border border-border rounded-lg p-6 shadow-sm">
              <h3 class="text-heading-4 text-card-foreground mb-2">Default Card</h3>
              <p class="text-body-2 text-muted-foreground mb-4">
                This card uses the default background and border colors from our custom design tokens.
              </p>
              <z-button zSize="sm">Action</z-button>
            </div>
            
            <div class="bg-accent border border-accent-foreground/20 rounded-lg p-6">
              <h3 class="text-heading-4 text-accent-foreground mb-2">Accent Card</h3>
              <p class="text-body-2 text-accent-foreground/80 mb-4">
                This card showcases the accent color from our Vista Blue palette.
              </p>
              <z-button zType="secondary" zSize="sm">Action</z-button>
            </div>
            
            <div class="bg-highlight border border-highlight-foreground/20 rounded-lg p-6">
              <h3 class="text-heading-4 text-highlight-foreground mb-2">Highlight Card</h3>
              <p class="text-body-2 text-highlight-foreground/80 mb-4">
                This card uses our Tiffany Blue highlight color for special content.
              </p>
              <z-button zType="outline" zSize="sm">Action</z-button>
            </div>
          </div>
        </section>

        <!-- Dark Mode Toggle Info -->
        <section class="bg-muted rounded-lg p-6">
          <h2 class="text-heading-3 text-foreground mb-4">Theme Support</h2>
          <p class="text-body-1 text-muted-foreground mb-4">
            Your custom design tokens support both light and dark themes. The dark theme uses:
          </p>
          <ul class="text-body-2 text-muted-foreground space-y-1 list-disc list-inside">
            <li>Space Cadet colors for backgrounds</li>
            <li>Inverted text colors for optimal contrast</li>
            <li>Adjusted accent colors for dark environments</li>
          </ul>
          <p class="text-caption text-muted-foreground mt-4">
            Add the 'dark' class to the html element to see the dark theme in action.
          </p>
        </section>
      </div>
    </div>
  `,
})
export class DemoComponent {}
