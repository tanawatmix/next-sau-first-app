export default function Page({params}:{params:{teacherId:string }}) {
  const {teacherId} = params;

  return (
    <div>
      <h1 className="text-2xl py-5 font-bold text-center justify-center text-green-500">
         TEACHER ID : {teacherId}
      </h1>
      <hr />
      <p className="text-center mx-10 mt-5  ">
        Welcome!!! my Teacher!!
      </p>
    </div>
  );
}
