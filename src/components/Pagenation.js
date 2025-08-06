import ReactPaginate from 'react-paginate';
const Pagenation = ({currentPage , pageCount}) => {
    const handlePageClick = (data)=>{
        currentPage(data.selected+1)
    };
  return (
   <ReactPaginate
        breakLabel="..."
        nextLabel="next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={2}
        marginPagesDisplayed={2}
        pageCount={pageCount}
        containerClassName={"pagination justify-content-center mt-5"}
        previousClassName='page-item'
        previousLinkClassName='page-link'
        pageClassName='page-item'
        pageLinkClassName='page-link'
        nextClassName='page-item'
        nextLinkClassName='page-link'
        activeClassName='active '
        activeLinkClassName='page-link'
        breakClassName='page-item'
        breakLinkClassName='page-link'
        previousLabel="< previous"
        
      />
  )
}

export default Pagenation