const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const fileMap = {
  role1: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/智川内堀-黄典奎.jpg',
  role2: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/胶杯圣主-王浩.jpg',
  role3: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/焦糖晚餐-程一帆.jpg',
  role4: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/饺嗣率谛-文晓帅.jpg',
  role5: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/原音修士-王知翰.jpg',
  role6: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/耐摔疤龙-黄奕龙.jpg',
  role7: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/胶始胶终-西西弗胶.jpg',
  role8: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/胶尅-闫方正&文晓帅.jpg',
  role9: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/巾帼胶杰-邹印.jpg',
  role10: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/胶吴太祖-贾士杰.jpg',
  role11: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/诡变诗杰-王浩.jpg',
  role12: 'cloud://cloud1-2gwec6xx7cc079ab.636c-cloud1-2gwec6xx7cc079ab-1413711905/勤政誓杰-阿卜来提.jpg'
};

exports.main = async (event) => {
  const ids = Array.isArray(event.ids) ? event.ids : [];
  const requestedAssets = ids
    .map(id => ({ id, fileID: fileMap[id] }))
    .filter(item => item.fileID);

  if (!requestedAssets.length) {
    return { assets: {} };
  }

  const result = await cloud.getTempFileURL({
    fileList: requestedAssets.map(item => item.fileID)
  });
  const assets = {};

  result.fileList.forEach((item, index) => {
    if (item.status === 0 && item.tempFileURL) {
      assets[requestedAssets[index].id] = item.tempFileURL;
    }
  });

  return { assets };
};
