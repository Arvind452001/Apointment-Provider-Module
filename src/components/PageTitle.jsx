import { Link } from "react-router-dom"

export default function PageTitle({ title, breadcrumbs }) {
  return (
    <div
      className="page-title-area bg-img bg-cover"
      style={{ backgroundImage: "url(/assets/images/page-title-bg-1.png)" }}
    >
      <div className="container">
        <div className="content">
          <h2>{title}</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              {breadcrumbs &&
                breadcrumbs.map((item, idx) => (
                  <li
                    key={idx}
                    className={item.active ? "breadcrumb-item active" : "breadcrumb-item"}
                    aria-current={item.active ? "page" : undefined}
                  >
                    {item.link ? <Link to={item.link}>{item.label}</Link> : item.label}
                  </li>
                ))}
            </ol>
          </nav>
        </div>
      </div>
    </div>
  )
}
