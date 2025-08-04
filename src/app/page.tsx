import HalftoneWaves from "@/components/halftone-waves"
import Header from "@/components/header"

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <HalftoneWaves />
      <Header />
      
      {/* Overlay */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(8px)',
        borderRadius: '1rem',
        padding: 'clamp(1.5rem, 5vw, 3rem)',
        maxWidth: 'min(600px, 90vw)',
        width: '90vw',
        textAlign: 'center',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        zIndex: 20
      }}>
        <h1 style={{
          color: 'white',
          fontSize: 'clamp(1.5rem, 6vw, 2.5rem)',
          fontWeight: '700',
          marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
          fontFamily: 'monospace',
          lineHeight: '1.2'
        }}>
          Train AI on 
          Live Video
        </h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: 'clamp(1rem, 4vw, 1.25rem)',
          lineHeight: '1.6',
          fontFamily: 'monospace',
          margin: 0,
          marginBottom: 'clamp(1.5rem, 4vw, 2rem)'
        }}>
          We turn live streams into instant, non-reconstructable data for AI — no storage, no hosting, no privacy headaches.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img src="/logo.svg" alt="Illusion Logo" style={{ width: 'clamp(3rem, 8vw, 4rem)', height: 'clamp(3rem, 8vw, 4rem)' }} />
        </div>
      </div>
    </main>
  )
}
