import CardCar from '../../components/cardCar';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import './styles.css';

export default function Catalog() {
    return (
        <>
            <Header />
            <main className='ct-catalog-main'>
                    <section id="ct-catalog-setion" className='ct-container'>
                        <h2>Venha nos visitar</h2>
                        <CardCar />
                        <CardCar />
                    </section>
            </main>
            <Footer />
        </>
    );
}
