import { Link } from 'react-router';
import { ROUTES } from '../shared/router/router';
import { useAppSelector } from '../app/store/hooks';
import { selectUserNickname } from '../entities/user/slices/userSlice';

export const MainPage = () => {
  const userNickname = useAppSelector(selectUserNickname)
  return (
    <div className="flex gap-4">
      <Link to={ROUTES.GAMES.ROULETTE}>Roulette</Link>
      <Link to={ROUTES.GAMES.SLOTS}>Slots</Link>
      <Link to={ROUTES.GAMES.HUMMER}>Hummer</Link>

      <span>{userNickname}</span>
    </div>
  )
};