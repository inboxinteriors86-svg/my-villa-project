import { client } from "@/sanity/client";

async function getProjects() {
  const query = `*[_type == "project"]{
    _id,
    title,
    description,
    "imageUrl": mainImage.asset->url,
    category
  }`;
  return await client.fetch(query, {}, { next: { revalidate: 0 } });
}

export default async function GalleryPage() {
  const projects = await getProjects();

  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Luxury Villa Projects</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {projects && projects.map((p: any) => (
          <div key={p._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
            {p.imageUrl && (
              <img 
                src={p.imageUrl} 
                alt={p.title} 
                style={{ width: '100%', borderRadius: '4px', marginBottom: '10px' }} 
              />
            )}
            <h2 style={{ fontSize: '1.2rem' }}>{p.title}</h2>
            <p style={{ color: '#666' }}>{p.description}</p>
            <span style={{ display: 'inline-block', background: '#eee', padding: '5px 10px', borderRadius: '4px', fontSize: '0.8rem' }}>
              {p.category}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}