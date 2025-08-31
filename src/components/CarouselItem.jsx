const CarouselItem = ({ img, name, title, active, onClick }) => {
  return (
    <li
      className="carousel__item"
      data-active={active || undefined}
      tabIndex={0}
      onClick={onClick}
    >
      <div className="carousel__box">
        <div className="carousel__image">
          <img
            src={`${img}?fit=crop&h=720&q=80`}
            width="480"
            height="720"
            alt={name}
          />
        </div>
        <div className="carousel__contents">
          <h2 className="user__name">{name}</h2>
          <h3 className="user__title">{title}</h3>
        </div>
      </div>
    </li>
  );
};
export default CarouselItem;
