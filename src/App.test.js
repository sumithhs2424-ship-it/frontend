import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import App from './App';

jest.mock('axios');
jest.mock('jspdf', () =>
  jest.fn(() => ({
    setFillColor: jest.fn(),
    rect: jest.fn(),
    setTextColor: jest.fn(),
    setFontSize: jest.fn(),
    text: jest.fn(),
    line: jest.fn(),
    output: jest.fn(() => 'data:application/pdf;base64,Zm9v'),
    save: jest.fn(),
  }))
);

test('shows customer and shop details and GST totals in the invoice preview', async () => {
  axios.get.mockResolvedValue({
    data: [
      {
        product_id: 'P001',
        name: 'Rice Bag',
        price: 1200,
        quantity: 25,
      },
    ],
  });

  render(<App />);

  const productInput = await screen.findByPlaceholderText(/search or type product id/i);
  await userEvent.type(productInput, 'P001{enter}');

  await waitFor(async () => {
    expect(await screen.findAllByText('Rice Bag')).toHaveLength(2);
  });

  await userEvent.type(screen.getByLabelText(/customer name/i), 'Ayesha Khan');
  await userEvent.clear(screen.getByLabelText(/shop name/i));
  await userEvent.type(screen.getByLabelText(/shop name/i), 'BrightMart Superstore');

  await userEvent.click(screen.getByRole('button', { name: /preview invoice/i }));

  expect(screen.getByText('Ayesha Khan')).toBeInTheDocument();
  expect(screen.getByText('BrightMart Superstore')).toBeInTheDocument();
  expect(screen.getByText('GST Amount')).toBeInTheDocument();
  expect(screen.getByText(/grand total/i)).toBeInTheDocument();
});

test('shows discount information in the billing preview', async () => {
  axios.get.mockResolvedValue({
    data: [
      {
        product_id: 'P001',
        name: 'Rice Bag',
        price: 1200,
        quantity: 25,
      },
    ],
  });

  render(<App />);

  const productInput = await screen.findByPlaceholderText(/search or type product id/i);
  await userEvent.type(productInput, 'P001{enter}');

  await waitFor(async () => {
    expect(await screen.findAllByText('Rice Bag')).toHaveLength(2);
  });

  await userEvent.click(screen.getByRole('button', { name: /preview invoice/i }));

  expect(screen.getByText(/discount/i)).toBeInTheDocument();
  expect(screen.getByText(/discount amount/i)).toBeInTheDocument();
});

test('saves Twilio credentials from the billing page', async () => {
  axios.get.mockResolvedValue({
    data: [
      {
        product_id: 'P001',
        name: 'Rice Bag',
        price: 1200,
        quantity: 25,
      },
    ],
  });
  axios.post.mockResolvedValue({ data: { status: 'configured' } });

  render(<App />);

  await userEvent.type(screen.getByLabelText(/twilio account sid/i), 'AC123');
  await userEvent.type(screen.getByLabelText(/twilio auth token/i), 'AUTH123');
  await userEvent.type(screen.getByLabelText(/twilio phone number/i), '+919876543210');
  await userEvent.click(screen.getByRole('button', { name: /save twilio settings/i }));

  await waitFor(() => {
    expect(axios.post).toHaveBeenCalledWith(
      'http://127.0.0.1:8000/configure-sms',
      {
        account_sid: 'AC123',
        auth_token: 'AUTH123',
        from_number: '+919876543210',
      }
    );
  });
});

test('sends the bill download link to the customer phone number', async () => {
  axios.get.mockResolvedValue({
    data: [
      {
        product_id: 'P001',
        name: 'Rice Bag',
        price: 1200,
        quantity: 25,
      },
    ],
  });
  axios.post.mockResolvedValue({ data: { status: 'sent' } });

  render(<App />);

  const productInput = await screen.findByPlaceholderText(/search or type product id/i);
  await userEvent.type(productInput, 'P001{enter}');

  await userEvent.type(screen.getByLabelText(/customer name/i), 'Ayesha Khan');
  await userEvent.type(screen.getByLabelText(/customer phone/i), '9876543210');
  await userEvent.clear(screen.getByLabelText(/shop name/i));
  await userEvent.type(screen.getByLabelText(/shop name/i), 'BrightMart Superstore');

  await userEvent.click(screen.getByRole('button', { name: /send sms with download link/i }));

  await waitFor(() => {
    expect(axios.post).toHaveBeenCalledWith(
      'http://127.0.0.1:8000/send-bill-sms',
      expect.objectContaining({
        customer_phone: '9876543210',
        shop_name: 'BrightMart Superstore',
      })
    );
  });
});
