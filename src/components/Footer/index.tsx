import carImg from '../../assets/car.png';
import './styles.css';


export default function Card() {
    return (
        <div className="ct-card">
            <img src={carImg} alt="carro"/>
            <h3>Audi Supra TT</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate, nisi</p>
        </div>
    );
}