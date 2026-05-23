import Card from './Card';

export default function Body({ guitarras }) {
  return (
    <main className="container-xl mt-5">
      <h2 className="text-center">Tu Alma Gemela</h2>
        <div className="row mt-5">
            {guitarras.map((guitarra) => (
                <Card 
                    key={guitarra.id} 
                    guitarra={guitarra}
                />
            ))}
        </div>
    </main>
  );
}
