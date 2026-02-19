
import React, { useEffect, useState } from 'react';


const Netflix = () => {
    const [inputValue, setInputValue] = useState('');
    const [filterdata, setFilterdata] = useState([]);
    console.log(inputValue)
    const handleChange = (e) => {
        setInputValue(e?.target?.value)
    };
    const moviesData = [
        { id: 0, name: "Bhahubali-1", hero: "prabhas", image: "https://upload.wikimedia.org/wikipedia/en/5/5f/Baahubali_The_Beginning_poster.jpg", link: "https://www.youtube.com/watch?v=Vh3D3Syk7yc" },
        { id: 1, name: "Bhahubali-2", hero: "prabhas", image: "https://upload.wikimedia.org/wikipedia/en/9/93/Baahubali_2_The_Conclusion_poster.jpg" },
        { id: 2, name: "Saaho", hero: "prabhas", image: "https://upload.wikimedia.org/wikipedia/en/6/6b/Saaho_poster.jpg" },
        { id: 3, name: "Radhe Shyam", hero: "prabhas", image: "https://upload.wikimedia.org/wikipedia/en/5/5a/Radhe_Shyam.jpg" },
        { id: 4, name: "Raja sab", hero: "prabhas", image: "https://upload.wikimedia.org/wikipedia/en/9/9e/The_RajaSaab_poster.jpg" },
        { id: 5, name: "Adi purush", hero: "prabhas", image: "https://upload.wikimedia.org/wikipedia/en/c/cf/Adipurush_poster.jpeg" },
        { id: 6, name: "Ala Vaikunthapurramuloo", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/2/28/Ala_Vaikunthapurramuloo.jpeg" },
        { id: 7, name: "Pushpa-1", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/7/75/Pushpa_-_The_Rise_%282021_film%29.jpg" },
        { id: 8, name: "Pushpa-2", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/1/11/Pushpa_2-_The_Rule.jpg" },
        { id: 9, name: "Aarya-1", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/3/3d/Aarya_Telugu_Movie.jpg" },
        { id: 10, name: "Aarya-2", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/8/82/Arya_2_Poster.jpg" },
        { id: 11, name: "Happy", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/c/c9/Happy_2006_poster.jpg" },
        { id: 12, name: "Race Gurram", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/6/64/Race_Gurram_%28film%29_poster.jpg" },
        { id: 13, name: "Bunny", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/3/36/Bunny_Telugu_poster.jpg" },
        { id: 14, name: "Parugu", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/a/a4/Parugu_poster.jpg" },
        { id: 15, name: "Julayi", hero: "Allu Arjun", image: "https://upload.wikimedia.org/wikipedia/en/2/2d/Julai_poster.jpg" },
        { id: 16, name: "Baadshah", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/7/71/Baadshah_Official_Poster.jpg" },
        { id: 17, name: "Temper", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/6/64/Temper_film_poster.jpg" },
        { id: 18, name: "Janta Garage", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2c/Janatha_Garage_poster.jpg/250px-Janatha_Garage_poster.jpg" },
        { id: 19, name: "Arvinda Sametha veeraraghava", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/f/f3/Aravinda_Sametha_Veera_Raghava_album_cover.jpg" },
        { id: 20, name: "RRR", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d7/RRR_Poster.jpg/250px-RRR_Poster.jpg" },
        { id: 21, name: "War-2", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/f/f5/War_2_official_poster.jpg" },
        { id: 22, name: "Devara", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/f/f0/Devara_Part_1.jpg" },
        { id: 23, name: "Adhurs", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/6/6a/Adhurs_poster.jpg" },
        { id: 24, name: "Ooseravelli", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/1/17/Oosaravelli_poster.jpg" },
        { id: 25, name: "Dhammu", hero: "Ntr", image: "https://upload.wikimedia.org/wikipedia/en/8/8e/Dammu_poster.jpg" },
        { id: 26, name: "Peddi", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/2/26/Peddi_Poster.jpg" },
        { id: 27, name: "RRR", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg" },
        { id: 28, name: "Magadheera", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/c/ce/Magadheera_Poster.jpg" },
        { id: 29, name: "Game Changer", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/6/6a/Game_Changer_Telugu.jpg" },
        { id: 30, name: "Rangasthalam", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/5/5d/Rangasthalam.jpg" },
        { id: 31, name: "Orange", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/d/dc/Orange_poster.jpg" },
        { id: 32, name: "Chirutha", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/5/58/Chirutha.jpg" },
        { id: 33, name: "Dhruva", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/5/53/Dhruva_Telugu_film_poster.jpg" },
        { id: 34, name: "Aavadu", hero: "Ram charan", image: "https://upload.wikimedia.org/wikipedia/en/e/e7/Yevadu_poster.jpg" },
        { id: 35, name: "Maharshi", hero: "Mahesh babu", image: "https://upload.wikimedia.org/wikipedia/en/3/37/Maharshi_poster.jpg" },
        { id: 36, name: "Bharat Ane Nenu", hero: "Mahesh babu", image: "https://upload.wikimedia.org/wikipedia/en/6/68/Bharat_Ane_Nenu_poster.jpg" },
        { id: 37, name: "Pokiri", hero: "Mahesh babu", image: "https://upload.wikimedia.org/wikipedia/en/b/b2/Pokiri_movie_poster.jpg" },
        { id: 38, name: "Athadu", hero: "Mahesh babu", image: "https://upload.wikimedia.org/wikipedia/en/e/ee/Athadu_Poster.jpg", link: "https://www.youtube.com/watch?v=REPH25hcJvE" },
        { id: 39, name: "Bussinessman", hero: "Mahesh babu", image: "https://upload.wikimedia.org/wikipedia/en/6/67/Businessman_poster.jpg" },
        { id: 40, name: "Okkadu", hero: "Mahesh babu", image: "https://upload.wikimedia.org/wikipedia/en/6/62/Okkadu_poster.jpg" },
    ];

    useEffect(() => {
        let res = moviesData?.filter(v => inputValue != "" ? v.name.toLowerCase(

        ).includes(inputValue.toLowerCase()) || v.hero.toLowerCase().includes(inputValue.toLowerCase()) : true)
        
        setFilterdata(res)
    }, [inputValue])

    return (
        <div>
            {/* <input
                className='form-control'
                type='text'
                onChange={(e) => handleChange(e)}
                placeholder='search..'

            >
            </input> */}
            <nav className="navbar bg-body-tertiary">
                <div className="container-fluid" >
                    <a className="navbar-brand" style={{ fontFamily: "poppins", fontSize: "50px",Color:"red" }}>movieflix</a>
                    <form className="d-flex" role="search">
                        <input className="form-control me-2" type="text" placeholder="Search your fav moives" aria-label="Search" onChange={(e) => handleChange(e)} />
                        <button className="btn btn-outline-success" type="submit">Search</button>
                    </form>
                </div>
            </nav>
            <div className=' mt-3 bg-danger'>
                <div className="d-flex flex-wrap gap-4 justify-content-center align-items-center">
                    {filterdata?.map((e, index) => (
                        <div className="property-card" key={index}>

                            <a href={e?.link}>
                                <div
                                    className="property-image"
                                    style={{
                                        backgroundImage: `url(${e.image})`
                                    }}
                                >
                                    <div className="property-image-title"></div>
                                </div>
                            </a>

                            <div className="property-description">
                                <h5>{e.name}</h5>
                                <p>{e.hero ||
                                    "No description available"}</p>
                            </div>

                            <a href="#">
                                <div className="property-social-icons"></div>
                            </a>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Netflix