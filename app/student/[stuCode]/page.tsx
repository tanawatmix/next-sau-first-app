export default function Page({params}:{params:{stuCode:string }}) {
  const {stuCode} = params;

  return (
    <div>
      <h1 className="text-2xl py-5 font-bold text-center justify-center text-green-500">
         STUDENT CODE : {stuCode}
      </h1>
      <hr />
      <p className="text-center mx-10 mt-5  ">
        Welcome!!! my Student!!
      </p>
    </div>
  );
}
