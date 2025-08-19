import React, { useState, useMemo } from 'react';
import { individualResults } from './data/individualResults';
import { teamResults } from './data/teamResults';
import FilterControls from './components/FilterControls';
import IndividualResultsTable from './components/IndividualResultsTable';
import TeamResultsTable from './components/TeamResultsTable';

type View = 'individual' | 'team';

const App: React.FC = () => {
    const [view, setView] = useState<View>('individual');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const individualCategories = useMemo(() => ['All', ...Array.from(new Set(individualResults.map(r => r.category)))], []);
    const teamCategories = useMemo(() => ['All', ...Array.from(new Set(teamResults.map(t => t.category)))], []);

    const handleViewChange = (newView: View) => {
        setView(newView);
        setSearchTerm('');
        setSelectedCategory('All');
    };

    const filteredIndividualResults = useMemo(() => {
        return individualResults.filter(racer => {
            const searchLower = searchTerm.toLowerCase();
            const termMatch = searchLower === '' ||
                racer.name.toLowerCase().includes(searchLower) ||
                racer.chip.toString().toLowerCase().includes(searchLower) ||
                racer.city.toLowerCase().includes(searchLower);

            const categoryMatch = selectedCategory === 'All' || racer.category === selectedCategory;

            return termMatch && categoryMatch;
        });
    }, [searchTerm, selectedCategory]);

    const filteredTeamResults = useMemo(() => {
        return teamResults.filter(team => {
            const searchLower = searchTerm.toLowerCase();
            const termMatch = searchLower === '' ||
                team.teamName.toLowerCase().includes(searchLower) ||
                team.members.some(m => m.name.toLowerCase().includes(searchLower)) ||
                team.members.some(m => m.city.toLowerCase().includes(searchLower));

            const categoryMatch = selectedCategory === 'All' || team.category === selectedCategory;

            return termMatch && categoryMatch;
        });
    }, [searchTerm, selectedCategory]);

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
            <header className="bg-white shadow-md p-6 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-purple-700">
                    10° CHAPALA RACE 2025 - Results
                </h1>
                <p className="text-gray-500 mt-1">San Gil, Colombia</p>
            </header>

            <main className="container mx-auto p-4 md:p-8">
                <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
                    <div className="border-b border-gray-200 mb-6">
                        <nav className="flex space-x-1 sm:space-x-4" aria-label="Tabs">
                            <button
                                onClick={() => handleViewChange('individual')}
                                className={`px-3 sm:px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200 whitespace-nowrap ${
                                    view === 'individual'
                                        ? 'border-b-2 border-purple-600 text-purple-700 bg-purple-50'
                                        : 'text-gray-500 hover:text-purple-700 hover:bg-gray-50'
                                }`}
                                aria-current={view === 'individual' ? 'page' : undefined}
                            >
                                Individual Results
                            </button>
                            <button
                                onClick={() => handleViewChange('team')}
                                className={`px-3 sm:px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200 whitespace-nowrap ${
                                    view === 'team'
                                        ? 'border-b-2 border-purple-600 text-purple-700 bg-purple-50'
                                        : 'text-gray-500 hover:text-purple-700 hover:bg-gray-50'
                                }`}
                                 aria-current={view === 'team' ? 'page' : undefined}
                            >
                                Team Results
                            </button>
                        </nav>
                    </div>

                    <FilterControls
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                        categories={view === 'individual' ? individualCategories : teamCategories}
                        searchPlaceholder={view === 'individual' ? "Search by name, chip, city..." : "Search by team, member, city..."}
                    />

                    {view === 'individual' ? (
                        <IndividualResultsTable results={filteredIndividualResults} />
                    ) : (
                        <TeamResultsTable results={filteredTeamResults} />
                    )}
                </div>
            </main>

            <footer className="text-center p-4 text-gray-500 text-sm">
                <p>Innovando el Cronometraje Electrónico Colombiano</p>
            </footer>
        </div>
    );
};

export default App;