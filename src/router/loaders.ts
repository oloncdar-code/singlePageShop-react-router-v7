// Loaders fetch data BEFORE the component renders; components read via useLoaderData()
export async function homeLoader() {
  const response = await fetch('https://dummyjson.com/products?limit=6');
  if (!response.ok) throw new Response('Failed to load products', { status: 500 });
  const data = await response.json();
  return { products: data.products };
}

export async function productLoader({ params }: { params: Record<string, string | undefined> }) {
  const response = await fetch(`https://dummyjson.com/products/${params.id}`);
  if (!response.ok) throw new Response('Product not found', { status: 404 });
  return response.json();
}
