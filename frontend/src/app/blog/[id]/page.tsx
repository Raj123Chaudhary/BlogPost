const articlePage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  console.log(id);

  return <div>single article page {id}</div>;
};
export default articlePage;
