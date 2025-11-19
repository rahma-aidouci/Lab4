function concatination (myColor){
  console.log("toString:", myColor.toString());
  console.log("join:", myColor.join(''));
  return{
    toStringformat: myColor.toString(),
    join: myColor.join(''),
};
}
module.exports = concatination;