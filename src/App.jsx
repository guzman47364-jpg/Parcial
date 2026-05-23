import { useState } from 'react';
import Header from './Components/Header';
import Body from './Components/Body';
import Footer from './Components/Footer';
import { db } from './Data/db';

function App() {
  const [guitarras, setGuitarras] = useState(db);

    return (
        <>
            <Header />
            <Body guitarras={guitarras} />
            <Footer />
        </>
    );
}

export default App;
