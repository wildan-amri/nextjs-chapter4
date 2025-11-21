export interface Berita {
    id: string;
    nama: string;
    tanggal: string;
    isi: string;
    imagePath?: string
}
export const beritalist: Berita[] = [
    {
        id: '1',
        nama: 'Fubuki Makan Sate',
        tanggal: '2024-04-01',
        isi: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is ',
        imagePath: '/fubuki.jpg',
    },
     {
        id: '2',
        nama: 'Gawr Gura Salto',
        tanggal: '2024-06-01',
        isi: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is ',
        imagePath:'/gura.jpg',
    },
     {
        id: '3',
        nama: 'Korone Joget',
        tanggal: '2024-03-01',
        isi: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is ',
        imagePath:'/korone.jpg',
    },
    {
        id: '4',
        nama: 'Sakura Balap',
        tanggal: '2024-06-01',
        isi: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is ',
        imagePath:'/sakura.jpg',
    },
] 