import { cn } from '@/lib/utils'

interface PaginationProps {
  totalItems: number
  itemsPerPage: number
  currentPage: number
  onPageChange: (pageNumber: number) => void
}

export function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage)

  const handleClick = (pageNumber: number) => {
    if (pageNumber !== currentPage && pageNumber > 0 && pageNumber <= totalPages) {
      onPageChange(pageNumber)
    }
  }

  const pageBtn = (active: boolean) =>
    cn('fd-pagination__btn', active && 'fd-pagination__btn--active')

  const renderPageNumbers = () => {
    const pages: React.ReactNode[] = []
    const maxShow = 5

    const addPage = (i: number) =>
      pages.push(
        <button
          key={i}
          className={pageBtn(currentPage === i)}
          onClick={() => handleClick(i)}
        >
          {i}
        </button>
      )

    const addEllipsis = (key: string) =>
      pages.push(
        <span key={key} className="fd-pagination__ellipsis">
          ···
        </span>
      )

    if (totalPages <= maxShow) {
      for (let i = 1; i <= totalPages; i++) addPage(i)
      return pages
    }

    if (currentPage <= 3) {
      for (let i = 1; i <= 3; i++) addPage(i)
      addEllipsis('e1')
      addPage(totalPages)
      return pages
    }

    if (currentPage > 3 && currentPage < totalPages - 2) {
      addPage(1)
      addEllipsis('e1')
      addPage(currentPage)
      addEllipsis('e2')
      addPage(totalPages)
      return pages
    }

    addPage(1)
    addEllipsis('e1')
    for (let i = totalPages - 2; i <= totalPages; i++) addPage(i)
    return pages
  }

  if (totalPages <= 1) return null

  return (
    <nav className="fd-pagination" aria-label="Navigasi halaman">
      <button
        className={cn(
          'fd-pagination__nav',
          currentPage === 1 && 'fd-pagination__nav--disabled'
        )}
        onClick={() => handleClick(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Halaman sebelumnya"
      >
        ←
      </button>

      <div className="fd-pagination__pages">
        {renderPageNumbers()}
      </div>

      <button
        className={cn(
          'fd-pagination__nav',
          currentPage === totalPages && 'fd-pagination__nav--disabled'
        )}
        onClick={() => handleClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Halaman berikutnya"
      >
        →
      </button>
    </nav>
  )
}