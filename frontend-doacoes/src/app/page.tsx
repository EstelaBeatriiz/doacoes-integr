import { createDependencies } from '@/infrastructure/container';
import { DependenciesProvider } from '@/presentation/providers/dependencies-provider';
import { HomeScreen } from '@/presentation/screens/home-screen';

// Busca o mural a cada acesso (e não apenas no momento do build).
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { getMuralBricks } = createDependencies();
  const initialBricks = await getMuralBricks.execute().catch((error) => {
    console.error('Não foi possível carregar o mural da API:', error);
    return [];
  });

  return (
    <DependenciesProvider initialBricks={initialBricks}>
      <HomeScreen initialBricks={initialBricks} />
    </DependenciesProvider>
  );
}
