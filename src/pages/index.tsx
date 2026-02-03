import { Link } from 'react-router';
import { ROUTES } from '../shared/router/router';

export const MainPage = () => {
  return (
    <div className="flex gap-4">
      <Link to={ROUTES.GAMES.ROULETTE}>Roulette</Link>
      <Link to={ROUTES.GAMES.SLOTS}>Slots</Link>
      <Link to={ROUTES.GAMES.HUMMER}>Hummer</Link>
    </div>
  )
};