import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('Maison Soirée Storefront', () => {
  beforeEach(() => {
    localStorage.clear();
    window.location.hash = '#/';
  });

  it('shows 18+ age gate on first visit and unlocks storefront on confirmation', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText(/For Adults 18 & Above/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /I am 18 or older/i }));

    expect(screen.queryByText(/For Adults 18 & Above/i)).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Make Time for Each Other/i })).toBeInTheDocument();
  });

  it('adds a product with selected option to the shopping bag drawer and updates count', async () => {
    const user = userEvent.setup();
    localStorage.setItem('maison_soiree_18plus', 'true');
    render(<App />);

    const addButtons = screen.getAllByRole('button', { name: /Add to Bag — ₹6,490/i });
    await user.click(addButtons[0]);

    expect(screen.getByRole('dialog', { name: /Shopping Bag/i })).toBeInTheDocument();
    expect(screen.getByText(/1 piece selected/i)).toBeInTheDocument();
  });

  it('applies coupon in shopping bag and preserves discount and exact total into checkout confirmation', async () => {
    const user = userEvent.setup();
    localStorage.setItem('maison_soiree_18plus', 'true');
    render(<App />);

    // Add The Romantic Evening Kit (₹6,490)
    const addButtons = screen.getAllByRole('button', { name: /Add to Bag — ₹6,490/i });
    await user.click(addButtons[0]);

    // Go to full Shopping Bag page
    await user.click(screen.getByRole('button', { name: /View Bag/i }));
    expect(screen.getByRole('heading', { name: 'Shopping Bag' })).toBeInTheDocument();

    // Apply SOIREE10 (10% off ₹6,490 = ₹649 discount -> ₹5,841 total, free shipping over ₹4,999)
    await user.type(screen.getByPlaceholderText(/SOIREE10/i), 'SOIREE10');
    await user.click(screen.getByRole('button', { name: /^Apply$/i }));
    expect(screen.getByText(/-₹649/i)).toBeInTheDocument();

    // Proceed to Checkout
    await user.click(screen.getByRole('button', { name: /Proceed to Discreet Checkout/i }));
    expect(screen.getByRole('heading', { name: /Complete Your Order/i })).toBeInTheDocument();
    expect(screen.getByText(/Privilege \(SOIREE10\)/i)).toBeInTheDocument();

    // Fill checkout form
    await user.type(screen.getByPlaceholderText(/Recipient name/i), 'Ananya Sharma');
    await user.type(screen.getByPlaceholderText(/\+91/i), '9820451190');
    await user.type(screen.getByPlaceholderText(/you@example.com/i), 'ananya@example.com');
    await user.type(screen.getByPlaceholderText(/House \/ Flat No/i), '14 Marine Drive');
    await user.type(screen.getByPlaceholderText(/Mumbai \/ Bengaluru/i), 'Mumbai');
    await user.type(screen.getByPlaceholderText('400001'), '400001');

    await user.click(screen.getByRole('button', { name: /Confirm Order — ₹5,841/i }));

    // Verify captured total is ₹5,841 (not ₹199 after cart clear!)
    expect(screen.getByText(/Thank You, Ananya Sharma/i)).toBeInTheDocument();
    expect(screen.getByText('₹5,841')).toBeInTheDocument();
  });
});
