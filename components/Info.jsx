export default function Info() {
    return (
        <>
            <div className= "info">
                <img src ="./myphoto.jpg" alt= "My Photo" className="photo" />
                <h1>Joseph Njuki</h1>
                <h2>Frontend Developer</h2>
                <p>josephnjuki.website</p>
            </div>
            <div className = "buttons">
                <a href = "gmail.com" className = "mail-btn">
                    <img src="/logos/icons8-mail-48.png" alt= "mail-icon"/>
                    Email
                </a>
                <a href = "linkedln.com" className = "linkedln-btn">
                    <img src="/logos/white-linkedln.png" alt= "mail-icon"/>
                    Linkedln
                </a>
            </div>
        </>
    )
}