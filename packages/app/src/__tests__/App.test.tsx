/**
 * External Dependencies.
 */
import { jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

/**
 * Mock the Frappe SDK so the test does not need a running Frappe site.
 * An error response makes the user page fall back to its sample users.
 */
jest.unstable_mockModule('frappe-react-sdk', () => ({
	useFrappeGetDocList: () => ({
		data: undefined,
		error: new Error('No Frappe site in tests'),
		isLoading: false,
	}),
}));

/**
 * Internal Dependencies.
 * Imported after the mock is registered (ES modules are not hoisted).
 */
const { default: App } = await import('../App');

/**
 * Test for App.
 */
describe('App', () => {
	it('renders the page heading and component demos', () => {
		render(<App />);

		expect(
			screen.getByRole('heading', { name: /frappe ui react starter/i })
		).toBeInTheDocument();
		expect(screen.getByText('Card Component')).toBeInTheDocument();
		expect(screen.getByText('Tabs Component')).toBeInTheDocument();
	});

	it('switches tab content when a tab is clicked', async () => {
		render(<App />);

		expect(screen.getByText(/Lorem ipsum dolor sit amet/)).toBeInTheDocument();
		expect(screen.queryByText(/Ut enim ad minim veniam/)).not.toBeInTheDocument();

		await userEvent.click(screen.getByRole('button', { name: 'Getting Started' }));

		expect(screen.getByText(/Ut enim ad minim veniam/)).toBeInTheDocument();
		expect(screen.queryByText(/Lorem ipsum dolor sit amet/)).not.toBeInTheDocument();
	});

	it('shows sample users when the Frappe site is unavailable', () => {
		render(<App />);

		expect(screen.getByText('John Doe')).toBeInTheDocument();
		expect(screen.getByText('Jane Smith')).toBeInTheDocument();
	});
});
