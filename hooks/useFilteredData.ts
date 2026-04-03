
import { useData } from '../context/DataContext';
import { Student } from '../types';

/**
 * Returns the already-filtered students from DataContext.
 * Filtering is now handled in DataContext based on the current user's role/scope.
 */
export const useFilteredData = (): Student[] => {
    const { students } = useData();
    return students;
};
