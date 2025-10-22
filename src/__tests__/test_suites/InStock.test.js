import React from 'react';
import { render, fireEvent, within, screen } from '@testing-library/react';
import App from '../../components/App';
import '@testing-library/jest-dom';

describe('3rd Deliverable', () => {
  test('marks a plant as sold out', async () => {
    global.fetch = jest.fn((url, options) => {
      if (options && options.method === 'PATCH') {
        const id = url.split('/').pop();
        const plant = global.basePlants.find(p => p.id == id);
        return Promise.resolve({
          json: () => Promise.resolve({ ...plant, isInStock: false })
        });
      } else {
        return Promise.resolve({
          json: () => Promise.resolve(global.basePlants)
        });
      }
    });

    render(<App />);

    // Get all plant items
    const plantItems = await screen.findAllByTestId('plant-item');
    expect(plantItems).toHaveLength(global.basePlants.length);

    // Select the first plant item
    const firstPlantItem = plantItems[0];

    // Find and click the "In Stock" button within the first plant item
    const inStockButton = within(firstPlantItem).getByText('In Stock');
    fireEvent.click(inStockButton);

    // Wait for the "Out of Stock" button to appear and verify its presence
    const outOfStockButton = await screen.findByText('Out of Stock');
    expect(outOfStockButton).toBeInTheDocument();
  });
})
