export default async function productDetailPage({ params }) {
    const { id } = await params;
    return (
        <>
            <h1>đây sản phẩm {id}</h1>
        </>
    );
}
