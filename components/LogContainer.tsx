type LogContainerProps = {
    logs: string[]
    id?: string
}

export const LogContainer = ({id, logs}: LogContainerProps) => {
  return (
    <div className="bg-gray-300" id={id}>
        {logs.map((line, index) => (
            <p>
                {line}
            </p>
        ))}
    </div>
  );
}