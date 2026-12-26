const paths = {
  home: 'M3 11 12 4l9 7M6 9.5V20h4v-6h4v6h4V9.5',
  the: 'M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3c-1 1.500 1 2 0 3.500M12 3c-1 1.500 1 2 0 3.500',
  lecture: 'M12 6C9 4 6 4 3 5v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v13',
  cinema: 'M4 10h16v10H4zM4 10 3 6l15-3 1 4zM8 5l2 3.500M13 4l2 3.500',
  edit: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  trash: 'M5 7h14M10 4h4M7 7l1 13h8l1-13M10 10v7M14 10v7',
  date: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
