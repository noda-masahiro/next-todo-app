type Props = {
  total: number;
  done: number;
};

export function Footer({ total, done }: Props) {
  return (
    <footer className='footer'>
      全 {total} 件 / 完了 {done} 件
    </footer>
  )
}
