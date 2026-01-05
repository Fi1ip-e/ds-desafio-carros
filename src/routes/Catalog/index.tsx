import CardCar from '../../components/cardCar';
import CardComment from '../../components/cardComment';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import './styles.css';

export default function Catalog() {
    return (
        <>
            <Header />
            <main>
                <div className='ct-catalog-main'>

                    <section id="ct-catalog-setion" className='ct-container'>
                        <h2>Venha nos visitar</h2>
                        <CardCar />
                        <CardCar />
                    </section>
                </div>
                <section className='ct-section-comment'>
                    <h2>O que estão dizendo</h2>
                    <CardComment />
                    <CardComment />
                    <CardComment />
                    <CardComment />
                    <CardComment />
                    <CardComment />
                </section>
            </main>
            <Footer />
        </>
    );
}
