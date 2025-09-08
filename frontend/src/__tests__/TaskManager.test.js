import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import App from '../App';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  clear: jest.fn()
};
global.localStorage = localStorageMock;

// Wrapper pour React Router
const AppWrapper = () => (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

describe('TaskManager Application', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockReturnValue(null);
    localStorageMock.setItem.mockClear();
  });

  test('ajouter une nouvelle tâche', async () => {
    render(<AppWrapper />);
    
    // Cliquer sur le bouton "Nouvelle tâche"
    const addButton = screen.getByText('+ Nouvelle tâche');
    fireEvent.click(addButton);

    // Vérifier que nous sommes sur la page d'ajout
    expect(screen.getByText('Nouvelle tâche')).toBeInTheDocument();

    // Remplir le formulaire
    const titleInput = screen.getByLabelText(/titre/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const prioritySelect = screen.getByLabelText(/priorité/i);

    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });
    fireEvent.change(prioritySelect, { target: { value: 'high' } });

    // Soumettre le formulaire
    const submitButton = screen.getByText('Créer la tâche');
    fireEvent.click(submitButton);

    // Vérifier que la tâche a été ajoutée (redirection vers dashboard)
    await waitFor(() => {
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
    });

    // Vérifier que localStorage a été appelé
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  test('marquer une tâche comme terminée', async () => {
    // Mock des données existantes
    const mockTasks = JSON.stringify([
      {
        id: '1',
        title: 'Test Task',
        description: 'Test Description',
        priority: 'medium',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ]);
    localStorageMock.getItem.mockReturnValue(mockTasks);

    render(<AppWrapper />);

    // Attendre que la tâche soit affichée
    await waitFor(() => {
      expect(screen.getByText('Test Task')).toBeInTheDocument();
    });

    // Trouver et cliquer sur la checkbox
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);

    // Vérifier que la checkbox est maintenant cochée
    await waitFor(() => {
      expect(checkbox).toBeChecked();
    });

    // Vérifier que localStorage a été mis à jour
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  test('supprimer une tâche', async () => {
    // Mock des données existantes
    const mockTasks = JSON.stringify([
      {
        id: '1',
        title: 'Task to Delete',
        description: 'This task will be deleted',
        priority: 'low',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ]);
    localStorageMock.getItem.mockReturnValue(mockTasks);

    render(<AppWrapper />);

    // Attendre que la tâche soit affichée
    await waitFor(() => {
      expect(screen.getByText('Task to Delete')).toBeInTheDocument();
    });

    // Cliquer sur le bouton supprimer
    const deleteButton = screen.getByText('Supprimer');
    fireEvent.click(deleteButton);

    // Vérifier que la tâche n'est plus affichée
    await waitFor(() => {
      expect(screen.queryByText('Task to Delete')).not.toBeInTheDocument();
    });

    // Vérifier que localStorage a été mis à jour
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  test('filtrer les tâches par statut', async () => {
    // Mock des données avec tâches complétées et non complétées
    const mockTasks = JSON.stringify([
      {
        id: '1',
        title: 'Completed Task',
        description: 'This is completed',
        priority: 'medium',
        completed: true,
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Pending Task',
        description: 'This is pending',
        priority: 'high',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ]);
    localStorageMock.getItem.mockReturnValue(mockTasks);

    render(<AppWrapper />);

    // Attendre que les tâches soient affichées
    await waitFor(() => {
      expect(screen.getByText('Completed Task')).toBeInTheDocument();
      expect(screen.getByText('Pending Task')).toBeInTheDocument();
    });

    // Cliquer sur le filtre "En cours"
    const pendingFilter = screen.getByText(/En cours/);
    fireEvent.click(pendingFilter);

    // Vérifier que seule la tâche en cours est affichée
    await waitFor(() => {
      expect(screen.getByText('Pending Task')).toBeInTheDocument();
      expect(screen.queryByText('Completed Task')).not.toBeInTheDocument();
    });
  });

  test('afficher les statistiques correctement', async () => {
    // Mock des données avec différentes priorités et statuts
    const mockTasks = JSON.stringify([
      {
        id: '1',
        title: 'High Priority Completed',
        priority: 'high',
        completed: true,
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Medium Priority Pending',
        priority: 'medium',
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        title: 'Low Priority Pending',
        priority: 'low',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ]);
    localStorageMock.getItem.mockReturnValue(mockTasks);

    render(<AppWrapper />);

    // Naviguer vers la page des statistiques
    const statsLink = screen.getByText('Statistiques');
    fireEvent.click(statsLink);

    // Vérifier que les statistiques sont affichées correctement
    await waitFor(() => {
      expect(screen.getByText('Statistiques')).toBeInTheDocument();
      // Vérifier les compteurs
      expect(screen.getByText('3')).toBeInTheDocument(); // Total
      expect(screen.getByText('1')).toBeInTheDocument(); // Terminées
      expect(screen.getByText('2')).toBeInTheDocument(); // En cours
    });
  });
});