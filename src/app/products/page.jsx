export default async function ProductPage({ searchParams }) {
    const { page = 1 } = await searchParams;

    return (
        <div>
            <h1>Sản phẩm</h1>
        </div>
    );
}
