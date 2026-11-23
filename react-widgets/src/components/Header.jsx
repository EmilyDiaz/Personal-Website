import { resolveSitePath } from '../sitePaths'

export default function Header(){
    return( 
        <>
        <a href={resolveSitePath('portfolio/')} id="homepage" aria-label="Portfolio Home Page"> Home
        </a>
        <nav>
            <a href={resolveSitePath('Resume/Emily Diaz-Fusco Resume.pdf')} target="_blank" rel="noopener noreferrer">View Resume</a>
            <a href={resolveSitePath('worldmap/')} >View World Map</a>
        </nav>
        </>
    )
}
