import carImg from '../../assets/car.png';
import './styles.css';


export default function CardCar() {
    return (
        <div className="ct-card">
            <img src={carImg} alt="carro"/>
            <p>Lorem ipsum dolor</p>
        </div>
    );
}