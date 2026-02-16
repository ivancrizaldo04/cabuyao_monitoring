# Cabuyao City Monitoring System - Design Plan

## Design Philosophy: Official Institutional Authority with Warm Accessibility

The Cabuyao City Monitoring System represents a government institution, requiring trust and professionalism while maintaining approachability for diverse citizens. The design balances official authority with warm, inviting aesthetics.

### Core Principles

1. **Institutional Trust**: Deep reds and greens (from the city seal) convey authority and civic responsibility
2. **Clear Hierarchy**: Straightforward information architecture with no confusion about navigation
3. **Accessibility First**: High contrast, readable typography, and intuitive form layouts
4. **Warm Professionalism**: Avoid cold corporate aesthetics; incorporate subtle warmth through spacing and color transitions

### Color Philosophy

- **Primary Red** (`#C84C3C`): From the Cabuyao seal, represents civic authority and urgency
- **Accent Green** (`#2D7A3E`): From the seal's foliage, represents growth and environmental monitoring
- **Dark Slate** (`#2C3E50`): Professional foreground text
- **Warm Neutral** (`#F5F3F0`): Soft background, less harsh than pure white
- **Subtle Gold** (`#D4A574`): Accent from the seal's decorative elements

**Emotional Intent**: Trustworthy yet approachable; official yet human-centered.

### Layout Paradigm

- **Two-Column Split Design**: Left side features the city seal and welcome message; right side contains form inputs
- **Asymmetric Balance**: The seal dominates the left visual space, while forms occupy the right with breathing room
- **Vertical Flow**: Forms stack naturally with clear spacing between sections

### Signature Elements

1. **City Seal Integration**: Prominently displayed on both login and sign-up pages
2. **Subtle Divider**: Soft vertical line separating the two sections
3. **Form Input Styling**: Minimalist with bottom borders and icon indicators (email, lock)

### Interaction Philosophy

- **Smooth Transitions**: Buttons and inputs respond with gentle color shifts
- **Clear Feedback**: Hover states show engagement; focus states are clearly visible
- **Form Validation**: Real-time feedback without harsh error messages

### Animation

- **Entrance**: Subtle fade-in and slight slide-up for form elements
- **Hover Effects**: Smooth color transitions on buttons (0.2s ease)
- **Focus States**: Soft glow effect on input fields
- **Transitions**: All interactive elements use `transition: all 0.3s ease`

### Typography System

- **Display Font**: "Poppins" (bold, 700) for headings and "WELCOME" text
- **Body Font**: "Inter" (regular, 400-500) for form labels and descriptions
- **Hierarchy**: 
  - "WELCOME" heading: 3.5rem, bold
  - Form title: 1.75rem, semi-bold
  - Labels: 0.875rem, regular
  - Button text: 0.95rem, medium

---

## Implementation Details

### Pages

1. **Login Page** (`/login`)
   - Left: City seal + "WELCOME" + system description
   - Right: Username and password inputs + Sign In button
   - Footer: "Forgot Password?" link + Sign Up call-to-action

2. **Sign-Up Page** (`/signup`)
   - Left: City seal + system description
   - Right: Email, password, confirm password inputs + Sign Up button
   - Footer: "Already have an account?" link + Sign In call-to-action

### Component Structure

- `AuthLayout`: Wrapper for login/signup pages with two-column layout
- `AuthForm`: Reusable form component with validation
- `FormInput`: Custom input component with icon support
- `CityHeader`: Displays seal and welcome message

---

## Design Rationale

This design respects the official nature of a city monitoring system while remaining accessible to citizens. The two-column layout allows for visual storytelling (seal + welcome message) alongside functional form inputs. The color palette draws directly from the Cabuyao City seal, creating instant visual recognition and trust.
