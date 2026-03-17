// Import du Higher Order Component (HOC)
import withLogging from './withLogging';

// Import du composant de base
import CustomButton from './Button';

// 
// On crée une nouvelle version du bouton
// en ajoutant la fonctionnalité de logging via le HOC
//
const EnhancedButton = withLogging(CustomButton);

// Export du composant enrichi
export default EnhancedButton;